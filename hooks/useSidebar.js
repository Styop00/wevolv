import DashboardIcon from '@/public/icons/sidebar/dashboard.svg'
import ProfileIcon from '@/public/icons/sidebar/profile.svg'
import ClientsIcon from '@/public/icons/sidebar/clients.svg'
import ClientServices from '@/public/icons/sidebar/client-services.svg'
import RepresentativesIcon from '@/public/icons/sidebar/representatives.svg'
import FeedManagementIcon from '@/public/icons/sidebar/feed-management.svg'
import MediaIcon from '@/public/icons/sidebar/media.svg'
import SubscriptionsIcon from '@/public/icons/sidebar/subscriptions.svg'
import MyVaultIcon from '@/public/icons/sidebar/my-vault.svg'
import TestimonialsIcon from '@/public/icons/sidebar/testimonials.svg'
import InsightsIcon from '@/public/icons/sidebar/insights.svg'
import {usePathname} from "next/navigation";
import {useCallback} from "react";

export const useSidebar = () => {
    const pathname = usePathname()

    const sidebarItems = [
        {
            key: '/dashboard',
            name: 'Dashboard',
            href: '/dashboard',
            icon: <DashboardIcon/>,
        },
        {
            key: '/profile',
            name: 'Profile',
            href: `/profile`,
            icon: <ProfileIcon/>,
        },
        {
            key: '/clients',
            name: 'Clients',
            href: `/clients`,
            icon: <ClientsIcon/>,
        },
        {
            key: '/client-services',
            href: `/client-services`,
            name: 'Client Services',
            icon: <ClientServices/>,
        },
        {
            key: '/representatives',
            name: 'Representatives',
            href: `/representatives`,
            icon: <RepresentativesIcon/>,
        },
        {
            key: '/feed-management',
            name: 'Feed Management',
            href: `/feed-management`,
            icon: <FeedManagementIcon/>,
        },
        {
            key: '/media',
            name: 'Media',
            href: `/media`,
            icon: <MediaIcon/>,
        },
        {
            key: '/subscriptions',
            name: 'Subscriptions',
            href: `/subscriptions`,
            icon: <SubscriptionsIcon/>,
        },
        {
            key: '/my-vault',
            name: 'My Vault',
            href: `/my-vault`,
            icon: <MyVaultIcon/>,
        },
        {
            key: '/testimonials',
            name: 'Testimonials',
            href: `/testimonials`,
            icon: <TestimonialsIcon/>,
        },
        {
            key: '/insights',
            name: 'Insights',
            href: `/insights`,
            icon: <InsightsIcon/>,
        },
    ]

    const checkIsActive = useCallback((routePath) => {
        return pathname.startsWith(routePath)
    }, [pathname]);

    return {
        sidebarItems,
        checkIsActive
    }
}