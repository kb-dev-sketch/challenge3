#include<stdio.h>
#include <stdlib.h>
#define N 5

int stack[N];
int top = -1;

void push() {
    int x;
    printf("Enter the data: ");
    scanf("%d", &x);
    if (top == N - 1) {
        printf("Overflow\n");
    } else {
        top++;
        stack[top] = x;
    }
}

void pop() {
    int item;
    if (top == -1) {
        printf("Underflow!\n");
    } else {
        item = stack[top];  // Use assignment instead of comparison
        top--;
        printf("Popped item: %d\n", item);
    }
}

void display() {
    if (top == -1) {
        printf("Stack is empty!\n");
        return;
    }
    printf("Stack elements: ");
    for (int i = top; i >= 0; i--) {
        printf("%d ", stack[i]);
    }
    printf("\n");
}

int main() {
    push();
    
    
    display();
    pop();
    display();
    return 0;
}



