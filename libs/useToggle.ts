import { useCallback, useState } from 'react'

const useToggle = (initialState: boolean): [boolean, (val?: boolean) => void] => {
	const [is, set] = useState(initialState)
	const toggle = useCallback((val) => {
		set(typeof val !== 'undefined' ? val : !is)
	}, [is])
	return [is, toggle]
}

export default useToggle