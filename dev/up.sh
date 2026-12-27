#!/bin/bash
# a fresh local server with the four test accounts
cd "$(dirname "$0")"; pkill -f "^node server.js" ; sleep .5
(PORT=8200 setsid node server.js > srv.log 2>&1 &); curl -s -o /dev/null localhost:8301 || (setsid python3 /home/claude/fonts/srv.py >/dev/null 2>&1 &); sleep 1.5; python3 seed.py
