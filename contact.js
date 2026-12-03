
function validateEmail(input, requiredMsg, invalidMsg) {
    // check if empty
    if (!hasValue(input, requiredMsg)) {
        return false;
    }
    // validating Email
    const emailRegex =
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    
        
    return true;
}
