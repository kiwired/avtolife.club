import { useEffect } from 'react'

const useJS = (src, onLoad) => {

	useEffect(() => {

		const script = document.createElement('script')
		script.type = 'text/javascript'
		script.async = true
		script.src = src

		script.addEventListener('load', onLoad)

		document.head.appendChild(script)

		return () => {}
	}, [src])

	return null
}

export default useJS