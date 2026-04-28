# include <stdio.h>
int main(){
    int i,a,b;
    printf("enter two number");
    scanf("%d %d",&a,&b);
    for(i=1;i<=a*b;i++){
        if(i%a==0&&i%b==0){
            break;
        }
    }printf("lcm of two number is %d\n",i);

        

}