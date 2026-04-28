# include <stdio.h>
int main (){
    char ch;
    printf("enter ch ");
    scanf("%c",&ch);
    if(ch='A'&&ch='Z'||ch='a'&&ch='z'){
        printf("this is alphabet\n");}
            else {
                printf("this is not alphabet\n");
            }
        
    
    return 0;
}