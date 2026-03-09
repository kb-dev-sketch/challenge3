#include<iostream>
using namespace std;
int main(){
int cp;
cout<<"enter the value of cp:";
cin>>cp;
int sp;
cout<<"enter the value of sp:";
cin>>sp;
if(sp>cp){
    int profit;
    profit=sp-cp;
cout<<"profit:"<<profit;
}
else if (cp>sp){
    int loss;
    loss=cp-sp;
    cout<<"loss:"<<loss;
}
else {
    cout<<"no profit no loss";
}
}
    