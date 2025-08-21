import { createBrowserRouter } from "react-router-dom";
import FlowPage from "../../pages/Flow";

const router = createBrowserRouter([
    {
        path:'',
        element:<FlowPage/>
    }
])

export default router