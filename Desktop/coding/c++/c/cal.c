# include <stdio.h>
int main (){
    char operation;
    double n1,n2;
    printf("enter an operation (+ ,-,*,/)");
    scanf("%c,&operation");
    printf("enter two operands:");
    scanf("%f %f",&n1,&n2);
    switch (operation){
    case '+':
    printf("%f + %f=%f",n1,n2,n1+n2);
    
    case'-':
    printf("%f -%f=%f",n1,n2,n1-n2);
    
    case'*':
    printf("%f *%f=%f",n1,n2,n1*n2);
    case'/':
    printf("%f/%f=%f",n1,n2,n1/n2);
    }
    return 0;






}