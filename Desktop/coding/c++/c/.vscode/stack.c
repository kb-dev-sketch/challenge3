# include <stdio.h>
#include<stdlib.h>
# define MAXSIZE 16
int stack [MAXSIZE],top=-1;
 int main (){
    int choice;
    do{
        printf("\n>>>>>>>stack>>>>>>>>");
        printf("\n 1.push\n 2.pop\n 3.display\n 4.exit");
        printf("\n.............");
        printf("\n enter your choice");
        scanf("%d",&choice);
        switch(choice)
        {
            case 1:push();break;
            case 2:pop();break;
            case 3:display();break;
        }
    }
    while(choice!=4);
    getch();
}
push(){
    int n;
    if(top==MAXSIZE-1){
        printf("\n stack overflow");
    }
    else{
        printf("enter an element ");
        scanf("%d",&n);
        top++;
        stack[top]=n;
    }

}

display(){
    int i;
    if(top==-1){
        printf("stack is empty");
    }
    else{
    printf("display all the stack element");
    for(i=top;i>=0;i--)
    printf("%d",stack[i]);
    
    }
}
  