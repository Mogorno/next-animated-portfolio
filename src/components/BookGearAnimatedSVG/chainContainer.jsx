'use client';

import { motion } from 'framer-motion';

const createChain = (length = 1, size = 8, color = 'black') => {
    const chain = (index) => {
        if (index % 2 === 0) {
            return (
                <div
                    key={`chain-index-${index}`}
                    style={{
                        height: `${size * 3}px`,
                        maxHeight: `${size * 3}px`,
                        minHeight: `${size * 3}px`,
                        width: `${size}px`,
                        maxWidth: `${size}px`,
                        minWidth: `${size}px`,
                        top: `-${size}px`,
                        position: 'relative',
                    }}
                >
                    <div
                        style={{
                            height: `${size * 5}px`,
                            width: `${size}px`,
                            position: 'absolute',
                            borderRadius: `${size * 1.5}px`,
                            backgroundColor: color,
                            boxShadow: `inset  ${
                                size / 10
                            }px 0px rgba(255, 255, 255, 0.2), inset -${
                                size / 10
                            }px 0px rgba(255, 255, 255, 0.6)`,
                            zIndex: 10,
                        }}
                    />
                </div>
            );
        } else {
            return (
                <div
                    key={`chain-index-${index}`}
                    style={{
                        height: `${size * 3}px`,
                        maxHeight: `${size * 3}px`,
                        minHeight: `${size * 3}px`,
                        width: `${size}px`,
                        maxWidth: `${size}px`,
                        minWidth: `${size}px`,
                        outlineStyle: 'solid',
                        outlineWidth: `${size}px`,
                        outlineColor: color,
                        borderRadius: `${size}px`,
                        position: 'relative',
                        backgroundColor: 'transparent',
                    }}
                />
            );
        }
    };

    let chainComponent = [];

    for (let index = 0; index < length; index++) {
        chainComponent.push(chain(index));
    }

    return chainComponent.reverse();
};

const ChainContainer = ({ height, size = 400, color = 'black' }) => {
    const chainSize = size / 50;
    return (
        <motion.div
            style={{
                height,
                position: 'relative',
                width: '100%',
                marginTop: `${chainSize}px`,
                overflow: 'clip',
                overflowClipMargin: `${chainSize}px`,
            }}
        >
            <div className="absolute w-full bottom-0 flex flex-col items-center justify-center">
                {createChain(15, chainSize, color)}
            </div>
        </motion.div>
    );
};

export default ChainContainer;
