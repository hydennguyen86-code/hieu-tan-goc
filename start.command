#!/bin/bash
# Hieu Tan Goc: mo app qua may chu nho tren chinh may nay (chi nghe 127.0.0.1). Can khi dung tro li AI ma mo file truc tiep khong goi duoc.
cd "$(dirname "$0")"
PORT=8765
(sleep 1; open "http://127.0.0.1:$PORT/index.html") &
exec python3 -m http.server "$PORT" --bind 127.0.0.1
