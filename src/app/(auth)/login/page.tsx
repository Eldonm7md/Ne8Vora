import { requireUnauth } from "@/lib/auth-utils";
import { LoginForm } from "@/features/auth/components/login-form";

const Page = async () => {

    await requireUnauth();
    return (
        <div>
            <LoginForm />
        </div>
    )
}

export default Page; 

// http://localhost:3000/(auth)/login
