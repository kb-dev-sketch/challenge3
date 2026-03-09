#include<stdio.h>
#include <stdlib.h>
struct node{
    int data;
    struct node *link;
};
struct node *top=0,*newnode;
void push (int x){
   
    newnode=(struct node*)malloc(sizeof(struct node));
    newnode->data=x;
    newnode->link=top;
    top=newnode;}
    void display(){
        struct node *temp;
        temp=top;
        if(top==0){
            printf("under flow");
        }
        else{
            while(temp!=0){
                printf("stack is %d\n",temp->data);
                temp=temp->link;
            }
        }
    }
    void peek (){
      if(top==0){
        printf("under flow");
      }
      else{
        printf("top element is %d ",top->data);
      }
      

    }
    void pop(int x){
        if(top==0){

    printf("under flow")}
    else{
        
    }



    }

void main(){
    push(2);
    push(45);
    push(33);
    push(90);
    display();
    peek();
    display();
    
}