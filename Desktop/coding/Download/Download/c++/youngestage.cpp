# include <iostream>
using namespace std;
int main (){ 
int ram;
    cout<<" write the age of ram::";
    cin>>ram;
int ajay;
cout<<"write the age of ajay::";
cin>>ajay;
int garg;
cout<<"write the age of garg ::";
cin>>garg;
if (ajay>ram and garg>ram){
    cout <<"ram is youngest";
}
if (ram>garg and ajay>garg){
    cout<<"gurg is youngest";          
    }
    if (ram>ajay and garg>ajay){   
        cout<<"ajay is youngest";
    
    
    if (ram=garg=ajay){
        cout<<"all have equal age";
    }
}
}

