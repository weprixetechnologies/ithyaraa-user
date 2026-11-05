"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import LoginAction from '@/components/pageComponents/loginAction';
import Loading from '@/components/ui/loading';
import axiosInstance from '@/lib/axiosInstance';

const DEFAULT_DESKTOP_IMAGE = 'https://images.bewakoof.com/web/rm-login-desk-v2.jpg';
const DEFAULT_MOBILE_IMAGE = 'https://images.bewakoof.com/web/rm-login-mobile-v3.jpg?dt=23:10:2024:15';

const LoginPage = () => {
    const router = useRouter();
    const [loginImageDesktop, setLoginImageDesktop] = useState(DEFAULT_DESKTOP_IMAGE);
    const [loginImageMobile, setLoginImageMobile] = useState(DEFAULT_MOBILE_IMAGE);
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        // Check cookies to see if user is already logged in
        const iil = document.cookie.split('; ').find(c => c.startsWith('_iil='))?.split('=')[1];
        const at = document.cookie.split('; ').find(c => c.startsWith('_at='))?.split('=')[1];
        const rt = document.cookie.split('; ').find(c => c.startsWith('_rt='))?.split('=')[1];

        if (iil === 'true' && at && rt) {
            router.replace('/');
            return;
        }

        const fetchSettings = async () => {
            try {
                const res = await axiosInstance.get('/settings');
                if (res?.data?.success && res.data.data) {
                    const settings = res.data.data;
                    if (settings.login_image) {
                        setLoginImageDesktop(settings.login_image);
                        setLoginImageMobile(settings.login_image_mobile || settings.login_image);
                    } else if (settings.login_image_mobile) {
                        setLoginImageMobile(settings.login_image_mobile);
                    }
                }
            } catch (err) {
                console.error('Error fetching settings for login image:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, [router]);

    if (isLoading) {
        return <Loading />; // Show loader while checking cookies & settings
    }

    return (
        <div className='bg-white w-full flex flex-col md:grid md:grid-cols-2 md:gap-5'>
            {/* Image Section - Main width of container is same as of now (w-full), image width fill & height auto */}
            <div className="w-full">
                <picture className="w-full h-auto block">
                    {loginImageMobile && (
                        <source media="(max-width: 767px)" srcSet={loginImageMobile} />
                    )}
                    <img
                        src={loginImageDesktop}
                        alt='Login Image'
                        className='w-full h-auto block object-cover'
                    />
                </picture>
            </div>

            {/* Content Section */}
            <div className="flex-1 flex flex-col w-full bg-white rounded-[30px] py-7 px-5 md:py-30 md:items-center relative -top-5 md:top-0">
                <div className="min-w-[70%]">
                    <p className='text-2xl font-medium'>Sign In Now</p>
                    <p className='text-sm font-medium text-secondary-text-deep mb-5'>Join Us Today to enjoy unlimited benefits</p>
                    <LoginAction />
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
