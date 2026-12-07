-- ═══════════════════════════════════════════════════════════════════
--  TENERIFE GO · Migración permisos_minimos
--  ───────────────────────────────────────────────────────────────────
--  7 de diciembre de 2026, a las 11:42:38 UTC. YA ESTÁ APLICADA en la
--  base de datos, con el «sí» de Jerome, desde Claude Code con el conector
--  de Supabase (migración 20261207114238): este fichero es su registro. Lo
--  que se ejecutó es el «do» de abajo, letra por letra (sin el salto de
--  línea del final, md5 ce4d69eb1ba924dd8995d341dd7eea68), con cuatro
--  líneas de comentario delante. Se puede volver a ejecutar sin errores,
--  pero no hace falta.
--
--  Lo que arregla (auditoría del 4-12, B5; nota 109). Los ficheros de
--  supabase/ dan a cada tabla los permisos que necesita («grant select …
--  to anon», «grant select, insert, update, delete … to authenticated»),
--  pero un «grant» suma y no quita, y Supabase da todos los permisos a anon
--  y a authenticated sobre cada tabla nueva de public (sus permisos por
--  defecto). Así que las siete tablas más antiguas se quedaron con todo:
--  anon podía, sobre el papel, leer, escribir, borrar y vaciar admins,
--  push_sends, anuncios_privado, anuncios, excursiones y souvenirs, y
--  authenticated lo mismo, también sobre favorites; y los dos podían usar
--  la secuencia de push_subs. La RLS lo impedía igual (sin política, ni se
--  lee ni se escribe; y TRUNCATE no se puede pedir por la API), y por eso
--  no era un agujero: era una segunda cerradura sin echar. Las tablas
--  nuevas (perfiles, pesos, caminatas, push_subs) ya se crearon con
--  «revoke all» delante y estaban bien.
--
--  Cómo queda (lo mismo que ya dicen los ficheros de supabase/):
--
--    tabla                         sin sesión (anon)   con sesión (authenticated)
--    admins, push_sends            nada                nada
--    push_subs                     nada (ya)           nada (ya)
--    anuncios_privado              nada                leer, crear, cambiar, borrar
--    anuncios, excursiones,        leer                leer, crear, cambiar, borrar
--      souvenirs
--    favorites                     nada (ya)           leer, crear, cambiar, borrar
--    perfiles, pesos, caminatas    nada (ya)           leer, crear, cambiar, borrar (ya)
--    la secuencia de push_subs     nada                nada
--
--  Lo que NO cambia: ninguna política, ninguna función, ningún dato. Lo que
--  la app hace lo sigue pudiendo hacer: sin sesión, leer los anuncios,
--  las excursiones y los souvenirs visibles y dar de alta la suscripción de
--  avisos (guardar_push_sub() es security definer); con sesión, sus
--  favoritos y su perfil; el administrador, su panel (es_admin() y
--  borrar_mi_cuenta() son security definer y leen admins como su dueño); y
--  el servidor (service_role), todo.
--
--  Una tabla nueva tiene que empezar igual, por «revoke all … from anon,
--  authenticated», y dar después lo que use la app, como perfil.sql: esta
--  migración no cambia los permisos por defecto de Supabase, que siguen
--  dando todo a los dos en cada tabla nueva de public.
--
--  Una sola orden, a propósito: o se aplica entera o no se aplica nada. Al
--  final mira cómo ha quedado cada tabla y, si alguna no ha quedado como
--  dice la lista de arriba (en Postgres 17 mira también MAINTAIN, su
--  permiso nuevo), falla y lo deshace todo. El cuerpo va entre comillas
--  simples y no con $$, como en los demás ficheros (al copiar y pegar, los
--  $$ llegan al editor como \$\$).
--
--  Probada antes en un PostgreSQL 16 local, con las tablas, las políticas y
--  las funciones de supabase/ y los permisos por defecto de Supabase: antes,
--  los permisos locales eran los de la base de datos viva, letra por letra;
--  después, lo que hace la app seguía funcionando y lo que no debe poder
--  hacerse daba «permission denied» (prueba-local/, en el zip de la nota
--  109).
--
--  Comprobado en la base de datos el mismo día, de 14:17 a 14:20 UTC (nota
--  117):
--  · los permisos de anon y authenticated: los 24 como dice la lista (a las
--    11:11 UTC, antes de aplicarla, 15 tenían de más);
--  · contra lo leído a las 11:11 UTC: las 32 políticas, las 6 funciones (su
--    texto, su dueño y sus permisos), los 3 disparadores, los permisos por
--    defecto, los miembros de cada rol y los permisos de postgres y de
--    service_role, iguales; solo cambian los de anon y authenticated, y solo
--    en esas siete tablas y en la secuencia;
--  · como anon y como authenticated, en una orden que se deshace entera: lo
--    que lee la app se sigue leyendo, guardar_push_sub() se sigue pudiendo
--    llamar sin sesión, y las tablas cerradas y la secuencia dan «sin
--    permiso» (42501);
--  · el asesor de seguridad de Supabase: los mismos cuatro avisos que antes;
--  · los registros de la API desde que se aplicó: las lecturas de la tienda,
--    en 200, y el robot de la notificación diaria (service_role), como
--    siempre.
-- ═══════════════════════════════════════════════════════════════════

do '
declare
  malo text;
begin
  -- Cada tabla: primero se le quita todo a los dos roles y despues se da lo
  -- que toca, como en perfil.sql. Asi no depende de que permisos existan en
  -- cada version de Postgres (la 17 trae uno mas, MAINTAIN, que «revoke
  -- truncate, references, trigger» dejaria puesto). Todo va en una sola
  -- transaccion: mientras tanto, los demas siguen viendo los permisos de antes.

  -- 1 · Solo las toca el servidor (y las funciones security definer)
  revoke all on table public.admins, public.push_sends from anon, authenticated;

  -- 2 · La facturación: nada sin sesión; con sesión, lo que usa el panel
  revoke all on table public.anuncios_privado from anon, authenticated;
  grant select, insert, update, delete on table public.anuncios_privado to authenticated;

  -- 3 · Lo que se ve sin cuenta: sin sesión, solo leer
  revoke all on table public.anuncios, public.excursiones, public.souvenirs from anon, authenticated;
  grant select on table public.anuncios, public.excursiones, public.souvenirs to anon, authenticated;
  grant insert, update, delete on table public.anuncios, public.excursiones, public.souvenirs to authenticated;

  -- 4 · Los favoritos: lo que usa la app
  revoke all on table public.favorites from anon, authenticated;
  grant select, insert, update, delete on table public.favorites to authenticated;

  -- 5 · La secuencia de push_subs: las altas entran por guardar_push_sub()
  revoke all on sequence public.push_subs_id_seq from anon, authenticated;

  -- 6 · Cómo ha quedado. Si algo no cuadra, se deshace todo.
  select string_agg(format(''%s para %s: tiene [%s] y debe tener [%s]'', e.tabla, e.rol, t.tiene, e.debe), ''; '')
    into malo
  from (values
    (''admins'',           ''anon'',          ''''),
    (''admins'',           ''authenticated'', ''''),
    (''push_sends'',       ''anon'',          ''''),
    (''push_sends'',       ''authenticated'', ''''),
    (''push_subs'',        ''anon'',          ''''),
    (''push_subs'',        ''authenticated'', ''''),
    (''anuncios_privado'', ''anon'',          ''''),
    (''anuncios_privado'', ''authenticated'', ''SELECT,INSERT,UPDATE,DELETE''),
    (''anuncios'',         ''anon'',          ''SELECT''),
    (''anuncios'',         ''authenticated'', ''SELECT,INSERT,UPDATE,DELETE''),
    (''excursiones'',      ''anon'',          ''SELECT''),
    (''excursiones'',      ''authenticated'', ''SELECT,INSERT,UPDATE,DELETE''),
    (''souvenirs'',        ''anon'',          ''SELECT''),
    (''souvenirs'',        ''authenticated'', ''SELECT,INSERT,UPDATE,DELETE''),
    (''favorites'',        ''anon'',          ''''),
    (''favorites'',        ''authenticated'', ''SELECT,INSERT,UPDATE,DELETE''),
    (''perfiles'',         ''anon'',          ''''),
    (''perfiles'',         ''authenticated'', ''SELECT,INSERT,UPDATE,DELETE''),
    (''pesos'',            ''anon'',          ''''),
    (''pesos'',            ''authenticated'', ''SELECT,INSERT,UPDATE,DELETE''),
    (''caminatas'',        ''anon'',          ''''),
    (''caminatas'',        ''authenticated'', ''SELECT,INSERT,UPDATE,DELETE'')
  ) as e(tabla, rol, debe)
  cross join lateral (
    select coalesce(string_agg(p, '','' order by o), '''') as tiene
    from unnest(array[''SELECT'',''INSERT'',''UPDATE'',''DELETE'',''TRUNCATE'',''REFERENCES'',''TRIGGER'']
                || case when current_setting(''server_version_num'')::int >= 170000 then array[''MAINTAIN''] else array[]::text[] end)
         with ordinality as x(p, o)
    where has_table_privilege(e.rol, format(''public.%I'', e.tabla), p)
  ) as t
  where t.tiene is distinct from e.debe;

  if malo is null
     and (has_sequence_privilege(''anon'', ''public.push_subs_id_seq'', ''USAGE'')
       or has_sequence_privilege(''anon'', ''public.push_subs_id_seq'', ''SELECT'')
       or has_sequence_privilege(''anon'', ''public.push_subs_id_seq'', ''UPDATE'')
       or has_sequence_privilege(''authenticated'', ''public.push_subs_id_seq'', ''USAGE'')
       or has_sequence_privilege(''authenticated'', ''public.push_subs_id_seq'', ''SELECT'')
       or has_sequence_privilege(''authenticated'', ''public.push_subs_id_seq'', ''UPDATE'')) then
    malo := ''la secuencia de push_subs sigue con permisos para anon o authenticated'';
  end if;

  if malo is not null then
    raise exception ''permisos_minimos: no ha quedado como debe, no se aplica nada. %'', malo;
  end if;
end';
