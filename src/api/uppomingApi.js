export const getUpcomingMovies = async () => {
    const responce = await fetch(
        "https://api.themoviedb.org/3/movie/upcoming?api_key=2fa8f297328a4293f06805fe0c1b915d&language=ru-RU&page=1"
    )
    const data = await responce.json()
    console.log(data);
    
    return data
}