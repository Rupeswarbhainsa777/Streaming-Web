


const asyncHandler = (reqHand) => {

    return (req, res, next) => {
        Promise.resolve(reqHand(req, res, next)).catch((err) => next(err));
    }


}

export {asyncHandler}

//
// const asyncHandler2 = (fun) => async (req, res, next) => {
//     try {
//         await fun(req,res,next);
//     }catch(err) {
//         res.status(err.code || 500).json({
//             success: false,
//             message: err.message,
//         });
//     }
//
// }
//
