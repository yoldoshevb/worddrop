#!/usr/bin/env bash
# lit_league + lit_halol ko'chirishlarini vaqtinchalik mahalliy PostgreSQL'da sinaydi. Jonli bazaga ulanmaydi.
set -euo pipefail
B=${PGBIN:-/usr/lib/postgresql/16/bin}; H=$(cd "$(dirname "$0")/.." && pwd); D=$(mktemp -d /tmp/lithalol.XXXX); P=54977
cp "$H"/migrations/20261230130000_lit_league.sql "$H"/migrations/20261231010000_lit_halol.sql "$H"/tests/lit_halol.sql "$D"/
chown -R postgres "$D"; r(){ runuser -u postgres -- "$@"; }
r "$B"/initdb -D "$D/d" -U postgres --auth=trust >/dev/null; r "$B"/pg_ctl -D "$D/d" -o "-p $P -k $D -c listen_addresses=" -l "$D/log" -w start >/dev/null
trap 'r "$B"/pg_ctl -D "$D/d" -m immediate stop >/dev/null' EXIT
cd "$D"; r psql -h "$D" -p $P -U postgres -v ON_ERROR_STOP=1 -q -f lit_halol.sql 2>&1 | grep -v '^$'
