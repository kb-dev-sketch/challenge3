# include <stdio.h>
int main(){
    int n;
    n=5;

    int fact=1;
    for(int i=1;i<=n;i++){
        fact*=i;
        
    }
    printf("factorial of 5 is %d",fact);
}
