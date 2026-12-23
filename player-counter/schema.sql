-- One row per player per game. A "player" is a random ID made up by the browser; nothing else about them is stored.
create table if not exists plays (
  player        uuid        not null,
  game          text        not null,
  first_played  timestamptz not null default now(),
  playing_until timestamptz not null,
  primary key (player, game)
);

-- Records a check-in from a game (if there is one), then returns the totals for the home page.
create or replace function player_counts(p_player text, p_game text, p_leaving boolean)
returns json language plpgsql as $$
begin
  if p_player ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' and p_game ~ '^[a-z0-9-]{1,40}$' then
    if p_leaving then
      update plays set playing_until = now() where player = p_player::uuid and game = p_game;
    else
      insert into plays (player, game, playing_until)
      values (p_player::uuid, p_game, now() + interval '100 seconds')
      on conflict (player, game) do update set playing_until = excluded.playing_until;
    end if;
  end if;
  return (select json_build_object(
    'now',  count(distinct player) filter (where playing_until > now()),
    'ever', count(distinct player)) from plays);
end $$;
