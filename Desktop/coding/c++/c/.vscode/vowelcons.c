# include <stdio.h>
int main (){
    char ch;
    printf("enter ch :");
    scanf("%c",&ch);
    if(ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u'){
        printf("vowel",ch);
    }
    else {
        printf("consonent",ch);

    }
    return 0;
}