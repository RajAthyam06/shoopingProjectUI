import React, {useState} from 'react'
import Header from '../shoppingfolder/components/Header'
import Banner from '../shoppingfolder/components/Banner'
import Collections from '../shoppingfolder/components/Collections'
import Footer from '../shoppingfolder/components/Footer'

import { Gents,Ladies } from '../shoppingfolder/data'
import WomanCollections from '../shoppingfolder/components/WomanCollections'


const MainPage = () => {

    const[gentsFashion, setGentsFashion] =  useState(Gents)
    const[ladiesFashion,setladiesFashion] = useState(Ladies)

 console.log(Gents);

  return (
    <div>
        <Header/>
        <Banner/>
        <Collections gentsFashion = {gentsFashion}/>
        <WomanCollections ladiesFashion = {ladiesFashion}/>
        <Footer/>
    </div>
  )
}

export default MainPage