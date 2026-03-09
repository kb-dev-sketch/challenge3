# include <stdio.h>
int main (){
    int a,count=0;
    printf("enter a");
    scanf("%d",&a);
    if (a==0){
        printf("number of digit is equal to 1")
    }
    else {
        while(a!=0){
       a=a/10;
       ++count;
        printf("number of digit %d",count);

        }
       
    }
}