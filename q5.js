function fibbonacci(n) {
  let num = n;
  let prev;
  let sum = 0;
  for (i = 0; i <= num; i++) {
    prev = 1 + i;
    sum = i + prev;
    console.log(i, prev, sum);
  }
}
fibbonacci(5);



a=0
b=1
c=a+b=1
d=c+b=2
e=2+3=5;
f=3+5=8