'use client'

import PageHeader from "@/components/Dashboard/PageHeader/PageHeader";
import HeaderLeftBox from "@/components/Dashboard/PageHeader/HeaderLeftBox/HeaderLeftBox";

const Page = () => {
    return (
        <PageHeader>
            <HeaderLeftBox title="Testimonials">
                Showcase client feedback by managing testimonials. Toggle to show or hide them on the mobile app, or
                request new ones to highlight your impact.
            </HeaderLeftBox>
        </PageHeader>
    );
};

export default Page;