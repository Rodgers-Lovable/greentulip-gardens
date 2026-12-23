export const nationalSeasons = ['madaraka', 'mazingira', 'mashujaa', 'jamhuri', 'labourday']
export const eidSeasons = ['eidfitr', 'eidadha']

export const isNational = (id: string) => nationalSeasons.includes(id)
export const isEid = (id: string) => eidSeasons.includes(id)
