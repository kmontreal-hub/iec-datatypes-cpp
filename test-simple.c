#include <stdio.h>

int main() {
    // Test IEC datatypes
    BOOL status = TRUE;
    INT counter = 0;
    REAL temperature = 25.5;
    TIME duration = 1000;
    STRING message = "Hello";
    
    // Test B&R keywords
    _INIT {
        // initialization code
    }
    
    _CYCLIC {
        // cyclic code
    }
    
    _LOCAL INT localVar = 10;
    _GLOBAL BOOL globalFlag = FALSE;
    _GLOBAL_RETAIN REAL persistentValue = 0.0;
    
    return 0;
} 