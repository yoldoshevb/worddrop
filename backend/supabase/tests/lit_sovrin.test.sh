#!/usr/bin/env bash
# lit_sovrin ko'chirishini (haftalik sovrinlar) vaqtinchalik mahalliy PostgreSQL'da sinaydi. Jonli bazaga ulanmaydi.
set -euo pipefail
B=${PGBIN:-/usr/lib/postgresql/16/bin}; H=$(cd "$(dirname "$0")/.." && pwd); D=$(mktemp -d /tmp/litsovrin.XXXX); P=54978
cp "$H"/migrations/20261230130000_lit_league.sql "$H"/migrations/20261231010000_lit_halol.sql "$H"/migrations/20261231020000_lit_sovrin.sql "$H"/tests/lit_sovrin.sql "$D"/
chown -R postgres "$D"; r(){ runuser -u postgres -- "$@"; }
r "$B"/initdb -D "$D/d" -U postgres --auth=trust >/dev/null; r "$B"/pg_ctl -D "$D/d" -o "-p $P -k $D -c listen_addresses=" -l "$D/log" -w start >/dev/null
trap 'r "$B"/pg_ctl -D "$D/d" -m immediate stop >/dev/null' EXIT
cd "$D"; r psql -h "$D" -p $P -U postgres -v ON_ERROR_STOP=1 -q -f lit_sovrin.sql > natija 2>&1 || { tail -5 natija; exit 1; }
grep -oE '(ok  |XATO) .*|ERROR.*' natija; if grep -qE 'XATO|ERROR' natija; then exit 1; fi
# ikki oyna bir vaqtda bosdi: faqat bittasi band qila oladi
Q="select wd_lit_prize_claim('00000000-0000-0000-0000-000000000001',(select id from navbat))->>'ok'"
for i in 1 2 3 4 5 6 7 8; do r psql -h "$D" -p $P -U postgres -Atc "$Q" & done > "$D/p" ; wait
[ "$(grep -c true "$D/p")" = 1 ] && echo "ok   sakkizta bir vaqtdagi bosishdan bittasi o'tdi" || { echo "XATO bir vaqtda bosish: $(tr '\n' ' ' < "$D/p")"; exit 1; }
