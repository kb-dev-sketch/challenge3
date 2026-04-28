# include<stdio.h>
#include <stdlib.h>
struct node{
    int data;
    struct node *next;
    struct node *prev;
};
struct node *head=NULL,*newnode,*temp,*newnode2,*node3,*node4,*node5;
void create();
void display();
void beginninginsert(); 
void lastinsert();
void middle();



int main(){
    printf("create double linked list");
    create();
    display();
    beginninginsert();
    printf("after inserting element");
    display();
    printf("insert in last");
    lastinsert();
    display();
    printf("after inserting in the middle of the list");
    middle();
    display();
    }


void create(){
    head=(struct node*)malloc(sizeof(struct node));
    head->data=89;
    head->prev=NULL;
    head->next=NULL;
    temp=head;
    newnode=(struct node *)malloc(sizeof(struct node));
    newnode->data=200;
    newnode->next=NULL;
    temp->next=newnode;
    newnode2=(struct node *)malloc(sizeof(struct node));
    newnode2->data=3000;
    newnode2->next=NULL;
    newnode->next=newnode2;
    newnode2->prev=newnode;
}
void beginninginsert(){
    node3=(struct node *)malloc(sizeof(struct node));
    node3->data=123;
    node3->prev=NULL;
    head->prev=node3;
    node3->next=head;
    head=node3;
    
}
void lastinsert(){
    node4=(struct node *)malloc(sizeof(struct node));
    node4->data=800;
    node4->prev=newnode2;
    node4->next=NULL;
    newnode2->next=node4;

}
void middle(){
    node5=(struct node *)malloc(sizeof(struct node));
    node5->data=37;
    node5->prev=newnode;
    node5->next=newnode2;
    newnode->next=node5;
}




 void display(){
    if(head==NULL){
        printf("list is empty");
        exit(1);
    }
    else{
        temp=head;
        while(temp!=NULL){
            printf("%d->",temp->data);
            temp=temp->next;
        }
        
    }
    printf("NULL\n");
   
 }