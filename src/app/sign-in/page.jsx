import { getUser } from "@/auth/getUserSession";
import { SignInForm } from "@/components/SignInForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { redirect } from "next/navigation";

export default async function SignInPage() {
    const userData = await getUser()

    if(userData != null){
        return redirect("/")
    }
    
    return <div className="pt-8">
    <Card className="max-w-3xl w-full mx-auto">
        <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Log in to your account</CardTitle>
        </CardHeader>
        <CardContent>
            <SignInForm/>
        </CardContent>
    </Card>
    </div>
}