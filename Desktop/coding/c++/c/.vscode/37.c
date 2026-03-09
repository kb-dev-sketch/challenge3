# include<stdio.h>
# include<stdlib.h>
# define MAX 5;
struct stack{
  int arr[MAX];
  int top;
};
void intitStack(struct Stack  *stack){
  stack->top=-1;
}
int isFull(struct Stack *stack){
return stack->top==MAX-1;
}
void push(struct Stack* stack,int value){
  if(isFull(stack)){
    printf("stack overflow! Unable to push %d\n",value);
  }
  else{
    stack->arr[++(stack->top)]
  }
}
    



