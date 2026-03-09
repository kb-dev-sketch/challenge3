# include <iostream>;
using namespace std;
int main (){
int a;
cout<<"enter the value of a::";
cin>>a;
int b ;
cout<<"enter the value of b::";
cin>>b;
int c;
cout<<"enter the value of c::";
cin>>c;
if(a>b and c>b){
    cout<<"least number is b::"<<b;
}
if (b>a and c>a){
    cout <<"least number is a::"<<a;

}
if (a>c and b>c){
    cout<<"least number is c::"<<c;

}

}

