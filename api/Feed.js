module.exports = (req, res) => {
  res.status(200).json({
    status: "success",
    movies: [
      {
        title: "فيلم مثال",
        stream_url: "https://example.com/stream.m3u8",
        server: "Server 1"
      }
    ],
    anime: [
      {
        title: "أنمي مثال",
        stream_url: "https://example.com/anime.m3u8",
        server: "Server 1"
      }
    ]
  });
};
