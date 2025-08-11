'use client';

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import TransitionProvider from '@/components/transitionProvider';
import { usePathname } from 'next/navigation';
import updateValueInObj from '../helpers/updateValueInObj';

const PageTransitionContext = createContext();

export const usePageTransitionContext = () => useContext(PageTransitionContext);

export const PageTransitionProvider = ({ children }) => {
    const pathname = usePathname();

    const [animation, setAnimation] = useState({
        currentAnimation: null,
        isRunning: false,
        isActive: true,
        primary: false,
        exit: false,
    });

    const fnRef = useRef(null);
    const mainTimeoutRef = useRef(null);
    const timeoutRef = useRef(null);

    const clearMainTimeoutRefFn = () => {
        if (!!mainTimeoutRef.current) {
            clearTimeout(mainTimeoutRef.current);
            mainTimeoutRef.current = null;
        }
    };

    const clearTimeoutRefFn = () => {
        if (!!timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    };

    const updateAnimation = useCallback((updatedFields) => {
        setAnimation((prev) => {
            const updatedObject = updateValueInObj(prev, updatedFields);
            if (!!updatedObject) {
                return updatedObject;
            }
            return prev;
        });
    }, []);

    const animationTrigger = useCallback((fn) => {
        if (!!fnRef.current) return;
        updateAnimation({
            isRunning: true,
            currentAnimation: 'exit',
            exit: true,
            primary: false,
        });
        fnRef.current = fn || null;
    }, []);

    useEffect(() => {
        if (!animation.exit && fnRef.current) {
            const myFn = fnRef.current;
            clearTimeoutRefFn();
            myFn();
            fnRef.current = null;
        }

        if (animation.exit) {
            timeoutRef.current = setTimeout(() => {
                updateAnimation({
                    isRunning: false,
                    currentAnimation: null,
                    exit: false,
                    primary: false,
                });
            }, 3000);
        }

        return clearTimeoutRefFn;
    }, [animation.exit]);

    useEffect(() => {
        if (animation.primary) {
            timeoutRef.current = setTimeout(() => {
                updateAnimation({
                    isRunning: false,
                    currentAnimation: null,
                    primary: false,
                    exit: false,
                });
            }, 3000);
        }
        return clearTimeoutRefFn;
    }, [animation.primary]);

    useEffect(() => {
        if (animation.isRunning && !animation.primary && !animation.exit) {
            mainTimeoutRef.current = setTimeout(() => {
                updateAnimation({
                    isRunning: false,
                    currentAnimation: null,
                    primary: false,
                    exit: false,
                });
            }, 3000);
        }
        return clearMainTimeoutRefFn;
    }, [animation.isRunning, animation.primary, animation.exit]);

    useEffect(() => {
        updateAnimation({
            isRunning: true,
            currentAnimation: 'primary',
            primary: true,
            exit: false,
        });
    }, [pathname]);

    const animationStop = useCallback(() => {
        if (animation.exit && !animation.primary)
            updateAnimation({
                currentAnimation: null,
                primary: false,
                exit: false,
            });
        if (!animation.exit && animation.primary)
            updateAnimation({
                isRunning: false,
                currentAnimation: null,
                primary: false,
                exit: false,
            });
        clearTimeoutRefFn();
    }, [animation.exit, animation.primary]);

    const contextValue = useMemo(
        () => ({
            ...animation,

            animationStop,
            animationTrigger,
        }),
        [animation, animationStop, animationTrigger]
    );

    // console.log(animation.exit, animation.primary);
    return (
        <PageTransitionContext.Provider value={contextValue}>
            <TransitionProvider animation={'cube'}>
                {children}
            </TransitionProvider>
        </PageTransitionContext.Provider>
    );
};
