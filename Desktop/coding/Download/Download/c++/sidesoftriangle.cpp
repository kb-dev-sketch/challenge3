#include <iostream>;
using namespace std;
int main (){
    int a;
    cout<<"enter the value of a:::";
    cin>>a;
    int b;
    cout<<"enter the value of b:::";
    cin>>b;
    int c;
    cout<<"enter the value of c:::";
    cin>>c;
    if( (a+b)>c and  (a+c)>b and  (b+c)>a ){
        cout<<"it is valid triangle ";
    }
    else {
         cout<<"it is  not a triangle ";
                  }
}    