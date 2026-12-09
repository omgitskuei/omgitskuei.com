// 'use client'

export const MultiSrcImage = ({
    multisizeSrc,
    avifSrc,
    webpSrc,
    hiresSrc,
    fallbackSrc,
    alt = "Example image",
}: {
    multisizeSrc?: {
        smallSrc: string,
        mediumSrc: string,
        largeSrc: string,
        fileType: string,
    };
    avifSrc?: string,
    webpSrc?: string,
    hiresSrc?: string,
    fallbackSrc: string,
    alt?: string,
}) => {
    return (
        <picture>
            {multisizeSrc && (
                <>
                    <source srcSet={multisizeSrc.smallSrc} media="(width <= 540px)" type={multisizeSrc.fileType} width={"100%"}/>
                    <source srcSet={multisizeSrc.mediumSrc} media="(width <= 1210px)" type={multisizeSrc.fileType} width={"100%"}/>
                    <source srcSet={multisizeSrc.largeSrc} media="(width >= 1211px)" type={multisizeSrc.fileType} width={"100%"}/>
                </>
            )}
            {avifSrc && <source srcSet={avifSrc} type="image/avif" />}
            {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
            {hiresSrc && <source srcSet={`${fallbackSrc} 1x, ${hiresSrc} 1.5x`} />}
            <img src={fallbackSrc} alt={alt} />
        </picture>
    );
};