// এখানে জাভা script এর এরর ক্লাস extend হচ্ছে apperror a

class AppError extends Error {
    public statusCode : number;

    constructor(statusCode: number, message: string, stack = ""){
        super(message)
        this.statusCode = statusCode

        if(stack){
            this.stack = stack
        }else{
            Error.captureStackTrace(this, this.constructor)
        }
    }
}

export default AppError;