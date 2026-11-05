"use client";

import React, { useEffect, useState } from 'react';
import ForgotAction from '@/components/pageComponents/forgotAction';
import axiosInstance from '@/lib/axiosInstance';

const DEFAULT_DESKTOP_IMAGE = 'https://images.bewakoof.com/web/rm-login-desk-v2.jpg';
const DEFAULT_MOBILE_IMAGE = 'https://images.bewakoof.com/web/rm-login-mobile-v3.jpg?dt=23:10:2024:15';

const Page = () => {
    const [loginImageDesktop, setLoginImageDesktop] = useState(DEFAULT_DESKTOP_IMAGE);
    const [loginImageMobile, setLoginImageMobile] = useState(DEFAULT_MOBILE_IMAGE);

    useEffect(() => {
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
                console.error('Error fetching settings for forgot password image:', err);
            }
        };
        fetchSettings();
    }, []);

    return (
        <div className='bg-white min-h-[100dvh] w-full flex flex-col md:grid md:grid-cols-2 md:gap-5'>
            {/* Image Section - Main width of container is same as of now (w-full), image width fill & height auto */}
            <div className="w-full">
                <picture className="w-full h-auto block">
                    {loginImageMobile && (
                        <source media="(max-width: 767px)" srcSet={loginImageMobile} />
                    )}
                    <img
                        src={loginImageDesktop}
                        alt='Forgot Password Image'
                        className='w-full h-auto block object-cover'
                    />
                </picture>
            </div>

            {/* Content Section */}
            <div className="flex-1 flex flex-col w-full bg-white rounded-[30px] py-7 px-5 md:py-30 md:items-center relative -top-5 md:top-0">
                <div className="min-w-[70%]">
                    <p className='text-2xl font-medium'>Forgot Password</p>
                    <p className='text-sm font-medium text-secondary-text-deep mb-5'>Dont Worry ! Your Account is Safe, We got your back</p>
                    <ForgotAction />
                </div>
            </div>
        </div>
    );
};

export default Page;
