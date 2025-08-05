#include <stdio.h>

// Test file for AS Code IEC Datatypes Extension
// This file should show IEC keywords in the same color as C keywords

void _INIT() {
    // B&R Automation Studio initialization function
    BOOL status = TRUE;
    INT counter = 0;
    REAL temperature = 25.5;
    TIME cycle_time = 1000; // milliseconds
    
    printf("AS Code IEC Extension Test\n");
}

void _CYCLIC() {
    // B&R Automation Studio cyclic function
    _LOCAL BOOL running = TRUE;
    _LOCAL INT sensor_value = 0;
    _LOCAL REAL pressure = 1.0;
    
    // IEC datatypes should be highlighted like C keywords
    DINT large_number = 2147483647;
    UINT unsigned_value = 65535;
    LREAL precise_value = 3.14159265359;
    
    // B&R specific keywords
    _GLOBAL BOOL system_ready;
    _GLOBAL_RETAIN INT persistent_counter;
    
    if (running) {
        sensor_value++;
        pressure += 0.1;
    }
}

int main() {
    // Standard C types should work normally
    int normal_int = 42;
    float normal_float = 3.14;
    char normal_char = 'A';
    
    // IEC types should be highlighted the same as C types
    BOOL iec_bool = TRUE;
    INT iec_int = 100;
    REAL iec_real = 2.718;
    
    return 0;
} 