import { useCallback, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Script from 'next/script'

interface PixelsProps {
	ids: {
		vk?: string
		yandex?: string
	}
}

const Pixels = ({ ids }: PixelsProps) => {

	// useContext()

	const router = useRouter()
	const [tags, setTags] = useState<{ VK?: any; ym?: any }>({})
	
	const onLoadScript = useCallback((key) => {
		return () => {
			console.log('onLoadScript', key)
			setTags((tags) => ({ ...tags, [key]: window[key] }))
		}
	}, [])

	useEffect(() => {
		window['ym'] = window['ym'] || function () { (window['ym'].a = window['ym'].a || []).push(arguments) }
		// @ts-ignore
		window['ym'].l = 1 * new Date();
	}, [])

	useEffect(() => {
		if (tags.VK) {
			// @ts-ignore
			tags.VK.Retargeting.Init(ids.vk)
			// @ts-ignore
			tags.VK.Retargeting.Hit()
		}
	}, [ids.vk, tags.VK])

	useEffect(() => {
		if (tags.ym) {
			// @ts-ignore
			tags.ym(ids.yandex, 'init', {
				clickmap: true,
				trackLinks: true,
				accurateTrackBounce: true
			})
		}
	}, [ids.yandex, tags.ym])

	useEffect(() => {

		const onRouteChange = () => {
			console.log('onRouteChange, VK.Retargeting.Hit()')
			// @ts-ignore
			if (tags.VK) {
				tags.VK.Retargeting.Hit()
			}
			if (tags.ym) {
				tags.ym(ids.yandex, 'hit', router.route)
			}
		}

		router.events.on('routeChangeComplete', onRouteChange)

		return () => {
			router.events.off('routeChangeComplete', onRouteChange)
		}
	}, [ids, tags, router.events])

	return (
		<>
			{ids.vk && (
				<Script src='https://vk.com/js/api/openapi.js?169' onLoad={onLoadScript('VK')} />
			)}
			{ids.yandex && (
				<Script src='https://mc.yandex.ru/metrika/tag.js' onLoad={onLoadScript('ym')} />
			)}
		</>
	)
}

export default Pixels