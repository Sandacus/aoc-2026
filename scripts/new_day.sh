# Create template for new day
mkdir ./src/day$1

cd ./src/day$1

touch index.ts utils.ts test.txt input.txt

cat ../../scripts/index-template.txt > index.ts

cat ../../scripts/utils-template.txt > utils.ts