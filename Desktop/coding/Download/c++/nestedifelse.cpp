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
  if   (a>b){
    if(a>c){
        cout<<"a is greatest number::: "<<a;
    }    
  else {
    cout<<"c is greatest number "<<c;
    
  }
    }
    else {
        if ( b>c){
            cout<<"b is the greaest number ::"<<b;

        }
        else {
            cout <<"c is the greates number ::"<<c;
            
        }
    }
}