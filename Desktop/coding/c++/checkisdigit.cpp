#include <iostream>
#include <cctype>
using namespace std;

int main() {
    char ch = '5';

    if(isdigit(ch))
        cout << "Digit";
    else
        cout << "Not digit";
}