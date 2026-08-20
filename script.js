import java.util.ArrayList;
import java.util.List;

public class BlogGamer {

    static class Post {
        private String titulo;
        private String jogo;
        private String categoria;
        private String conteudo;

        public Post(String titulo, String jogo, String categoria, String conteudo) {
            this.titulo = titulo;
            this.jogo = jogo;
            this.categoria = categoria;
            this.conteudo = conteudo;
        }

        public void exibirPost() {
            System.out.println("==========================================");
            System.out.println("[" + categoria.toUpperCase() + "] " + titulo);
            System.out.println("Jogo: " + jogo);
            System.out.println("------------------------------------------");
            System.out.println(conteudo);
            System.out.println("==========================================\n");
        }
    }

    public static void main(String[] args) {
        List<Post> posts = new ArrayList<>();

        posts.add(new Post(
            "Vale a pena jogar em 2026?", 
            "Elden Ring", 
            "Análise", 
            "O jogo continua sendo uma referência absoluta em design de mundo aberto e desafio."
        ));

        posts.add(new Post(
            "Segredos e Easter Eggs", 
            "Cyberpunk 2077", 
            "Dicas", 
            "Confira a localização das melhores armas icônicas escondidas pelo mapa."
        ));

        System.out.println("=== BEM-VINDO AO BLOG GAMER ===\n");
        for (Post post : posts) {
            post.exibirPost();
        }
    }
}