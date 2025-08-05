'use client'

import Tabs from "@/components/UI/Tabs/Tabs";
import Button from "@/components/UI/Button/Button";
import PlusIcon from "@/public/icons/plus-icon.svg"
import MyServicesTab from "@/components/Dashboard/ClientServices/MyServicesTab/MyServicesTab";
import RequestsTab from "@/components/Dashboard/ClientServices/RequestsTab/RequestsTab";

const ClientServices = () => {

    const tabs = [
        {
            key: 'requests',
            label: 'Requests',
            content: <RequestsTab/>
        },
        {
            key: 'my-services',
            label: 'My Services',
            action: <Button variant={'purple-gradient'}> <PlusIcon/> Add Service</Button>,
            content: <MyServicesTab/>
        }
    ];

    return (
        <>
            <Tabs tabs={tabs} defaultActiveKey={'requests'}/>
        </>
    );
};

export default ClientServices;