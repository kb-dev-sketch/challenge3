#include <iostream>
using namespace std;

class Student {
public:
    static int count;   // declaration

    Student() {
        count++;
    }
};

// definition (outside class)
int Student::count = 0;

int main() {
    Student s1, s2, s3;
    cout << Student::count;
}
