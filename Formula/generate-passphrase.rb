class GeneratePassphrase < Formula
  desc "Generate cryptographically random passphrases and copy them to the clipboard"
  homepage "https://github.com/raymonepping/passphrase_generator"
  url "https://github.com/raymonepping/passphrase_generator/archive/refs/tags/v1.0.1.tar.gz"
  sha256 "9434423006bc6eb7f989183dbbccd8cffc9c90178de7288b562c334b74eb3429"
  license "GPL-3.0-only"

  depends_on "node"

  def install
    libexec.install "generate", "lib", ".version"

    ["generate_passphrase", "generate"].each do |command|
      (bin/command).write <<~SH
        #!/bin/sh
        exec "#{formula_opt_bin("node")}/node" "#{libexec}/generate" "$@"
      SH
      (bin/command).chmod 0755
    end
  end

  def caveats
    <<~EOS
      Main command:
        generate_passphrase -12

      The shorter `generate` command remains available as an alias.
      Passphrases copy to the clipboard by default. Use --print to write to stdout.
    EOS
  end

  test do
    assert_equal "generate_passphrase #{version}", shell_output("#{bin}/generate_passphrase --version").strip
    assert_match "--symbols", shell_output("#{bin}/generate_passphrase --help")
    output = shell_output("#{bin}/generate_passphrase -12 --print").strip
    assert_match(/\A[a-zA-Z2-9]{12}\z/, output)
  end
end
