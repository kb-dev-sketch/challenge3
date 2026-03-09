#include <stdio.h>
#include <stdlib.h>

#define MAX 100

// Structure to represent a graph edge
typedef struct {
    int src, dest, weight;
} Edge;

// Structure to represent a subset for union-find
typedef struct {
    int parent;
    int rank;
} Subset;

// Function to compare two edges (used for sorting)
int compare(const void* a, const void* b) {
    return ((Edge*)a)->weight - ((Edge*)b)->weight;
}

// Function to find the subset of an element
int find(Subset subsets[], int i) {
    if (subsets[i].parent != i) {
        subsets[i].parent = find(subsets, subsets[i].parent); // Path compression
    }
    return subsets[i].parent;
}

// Function to do union of two subsets
void unionSubsets(Subset subsets[], int x, int y) {
    int xroot = find(subsets, x);
    int yroot = find(subsets, y);

    if (subsets[xroot].rank < subsets[yroot].rank) {
        subsets[xroot].parent = yroot;
    } else if (subsets[xroot].rank > subsets[yroot].rank) {
        subsets[yroot].parent = xroot;
    } else {
        subsets[yroot].parent = xroot;
        subsets[xroot].rank++;
    }
}

// Function to implement Kruskal's algorithm
void kruskal(Edge edges[], int numEdges, int numVertices) {
    Edge result[MAX]; // To store the resultant MST
    int e = 0; // Index for result[]
    int i = 0; // Index variable for sorted edges

    // Step 1: Sort all the edges in non-decreasing order of their weight
    qsort(edges, numEdges, sizeof(edges[0]), compare);

    // Allocate memory for creating subsets
    Subset *subsets = (Subset*)malloc(numVertices * sizeof(Subset));

    // Create numVertices subsets with single elements
    for (int v = 0; v < numVertices; ++v) {
        subsets[v].parent = v;
        subsets[v].rank = 0;
    }

    // Number of edges to be taken is equal to V-1
    while (e < numVertices - 1 && i < numEdges) {
        // Step 2: Pick the smallest edge and increment the index
        Edge nextEdge = edges[i++];

        // Find the subsets of the vertices of the picked edge
        int x = find(subsets, nextEdge.src);
        int y = find(subsets, nextEdge.dest);

        // If including this edge does not cause a cycle
        if (x != y) {
            result[e++] = nextEdge; // Include it in the result
            unionSubsets(subsets, x, y); // Union the subsets
        }
    }

    // Print the resulting MST
    printf("Edges in the Minimum Spanning Tree:\n");
    for (i = 0; i < e; ++i) {
        printf("%d -- %d == %d\n", result[i].src, result[i].dest, result[i].weight);
    }

    free(subsets);
}

// Main function
int main() {
    int numVertices, numEdges;

    // Example graph
    printf("Enter number of vertices: ");
    scanf("%d", &numVertices);
    printf("Enter number of edges: ");
    scanf("%d", &numEdges);

    Edge edges[MAX];

    printf("Enter edges in the format (src dest weight):\n");
    for (int i = 0; i < numEdges; i++) {
        scanf("%d %d %d", &edges[i].src, &edges[i].dest, &edges[i].weight);
    }

    kruskal(edges, numEdges, numVertices);

    return 0;
}