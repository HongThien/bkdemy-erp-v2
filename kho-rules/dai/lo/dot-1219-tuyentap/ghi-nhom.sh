# ghi-nhom.sh <nhóm…> — cổng + dò trùng + ghi Kho đề thi, có khoá để không chạy hai lượt cùng lúc
D=kho-rules/dai/lo/dot-1219-hk2; T=kho-rules/dai/lo/dot-1219-tuyentap; K=C:/Users/Admin/bk-kho-lam-viec/khoa-ghi-tt
until mkdir "$K" 2>/dev/null; do sleep 5; done; trap 'rmdir "$K"' EXIT
f="$T/l-$(echo $* | tr ' ' '-').json"; node $T/lot.mjs "$@" > "$f"; node $T/chuan-ten.mjs "$f"; node $D/cong.mjs "$f"; node --env-file=.env $D/do-de-trung.mjs "$f"; node --env-file=.env $D/ghi-dot.mjs "$f" --ghi
