#!/bin/sh
# Builds the trial and puts page/trial.wasm in place: sh source/build.sh
set -e
cd "$(dirname "$0")/../trial"
: "${CARGO_TARGET_DIR:=$(cd ../../../../.. && pwd)/.cache/trial}"; export CARGO_TARGET_DIR
cargo build --release --quiet --bins
RUSTFLAGS="-C target-feature=+simd128" cargo build --release --quiet --lib --target wasm32-unknown-unknown
cp "$CARGO_TARGET_DIR/wasm32-unknown-unknown/release/trial.wasm" ../page/trial.wasm
