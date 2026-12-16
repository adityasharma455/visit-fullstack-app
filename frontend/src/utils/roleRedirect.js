export function getDashBoardPath(role){
    switch(role){
        case "ADMIN":
            return "/admin/dashboard";
        
        case "MANAGER":
            return "/manager/dashboard";
        
        case "SALESPERSON":
            return "/salesperson/dashboard";

        default:
            return "/login";
    }
}