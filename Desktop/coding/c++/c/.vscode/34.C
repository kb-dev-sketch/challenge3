#include <stdio.h>
#include <stdlib.h>

struct node {
    int data;
    struct node *add;
};

struct node *start = NULL, *new1, *temp,*new2,*prev,*next;

void create();
void display();
void deletelast();
void deletefirst();

int main() {
    printf("Creating linked list...\n");
    create();
    display();
    printf("after delete the node");
    deletelast();
    display();
    printf("after delete first node");
    deletefirst();
    display();

   
}

void create() {
    start = (struct node *)malloc(sizeof(struct node));
    if (start == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    start->data = 45;
    start->add = NULL;

    new1 = (struct node *)malloc(sizeof(struct node));
    if (new1 == NULL) {
        printf("Memory allocation failed\n");
        exit(1);
    }
    new1->data = 99;
    new1->add = NULL;
    start->add = new1; // Link the first node to the second node
    new2=(struct node *)malloc(sizeof(struct node));
    new2->data=100;
    new2->add=NULL;
    new1->add=new2;
    
}
void deletelast(){
   start->add=new2;
   free(new1);                                                                          
}
void deletefirst(){
    start=



}









    

    

void display() {
    if (start == NULL) {
        printf("Linked list is not found.\n");
        return; // Exit the function if the list is empty
    } else {
        temp = start; // Initialize temp to the start of the list
    }

    printf("The linked list is: ");
    while (temp != NULL) {
        printf("%d -> ", temp->data); // Print the current node's data
        temp = temp->add; // Move to the next node
    }
    printf("NULL\n"); // Indicate the end of the list
}