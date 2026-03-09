# include <stdio.h>
 # include <math.h>
int main (){
    float x,a;
    printf("enter the value of x:\n");
    scanf("%f",&x );
    a=sqrt(pow(x,2)-(x*2)+1);
    printf("answer %f",a);
    return 0;
}