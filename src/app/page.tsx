import { requireAuth} from "@/lib/auth-utils";
import { caller } from "@/trpc/server";
import { LogoutButton } from "./logout";
const Page = async () => {
    await requireAuth();
    const data = await caller.getUsers();
    return (
        <div className="flex min-h-screen flex-col items-center justify-center">
           protected server component
           <div>
           <pre className="rounded-lg border p-4 overflow-auto">
                {JSON.stringify(data, null, 2)}
           </pre>
        </div>
        <LogoutButton />
       </div>
    );
};

export default Page;