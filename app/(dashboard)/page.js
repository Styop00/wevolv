'use client'

import {useEffect} from "react";
import {useRouter} from "next/navigation";

const Page = () => <RedirectDashboard/>

export default Page;

const RedirectDashboard = () => {
    const router = useRouter()

    useEffect(() => {
        console.log(123123);
        router.push(`dashboard`)
    }, [router]);
}
