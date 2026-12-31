#!/usr/bin/env bash
# Bepul Pro va ilova ichidagi xatlar ko'chirishini vaqtinchalik mahalliy PostgreSQL'da sinaydi. Jonli bazaga ulanmaydi.
set -euo pipefail
B=${PGBIN:-/usr/lib/postgresql/16/bin}; H=$(cd "$(dirname "$0")/.." && pwd); D=$(mktemp -d /tmp/probepul.XXXX); P=54979
cp "$H"/migrations/20261231120000_wd_pro_free.sql "$H"/migrations/20261231121000_wd_xat.sql "$H"/tests/pro_bepul_xat.sql "$D"/; cp "$H"/tests/pro_bepul_asl.sql "$D"/asl.sql
chown -R postgres "$D"; r(){ runuser -u postgres -- "$@"; }
r "$B"/initdb -D "$D/d" -U postgres --auth=trust >/dev/null; r "$B"/pg_ctl -D "$D/d" -o "-p $P -k $D -c listen_addresses=" -l "$D/log" -w start >/dev/null
trap 'r "$B"/pg_ctl -D "$D/d" -m immediate stop >/dev/null' EXIT
cd "$D"; r psql -h "$D" -p $P -U postgres -v ON_ERROR_STOP=1 -q -f pro_bepul_xat.sql > natija 2>&1 || { tail -5 natija; exit 1; }
grep -oE '(ok  |XATO) .*|ERROR.*' natija; if grep -qE 'XATO|ERROR' natija; then exit 1; fi
